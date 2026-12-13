

"""
SignBridge AI — Unified Inference Pipeline

Loads:
1. Final FER2013 emotion recognition model.
2. Pretrained WLASL2000 / I3D sign recognition model.

No model training is performed here.
"""

import sys
from pathlib import Path

import cv2
import numpy as np
import torch
import torch.nn.functional as F

from PIL import Image

try:
    from .emotion_model import build_emotion_model
except ImportError:
    from emotion_model import build_emotion_model


class SignBridgeInference:

    def __init__(
        self,
        model_path="models/SignBridgeAI_Complete.pth",
        sign_repo_path="sign_recognition",
        device=None
    ):

        self.device = torch.device(
            device or ("cuda" if torch.cuda.is_available() else "cpu")
        )

        self.model_path = Path(model_path)
        self.sign_repo_path = Path(sign_repo_path)

        if not self.model_path.exists():
            raise FileNotFoundError(
                f"Combined model not found: {self.model_path}"
            )

        # Load saved model package.
        try:
            self.package = torch.load(
                self.model_path,
                map_location="cpu",
                weights_only=False
            )
        except TypeError:
            self.package = torch.load(
                self.model_path,
                map_location="cpu"
            )

        self.models = self.package["models"]

        # Load emotion recognition model.
        self._load_emotion_model()

        # Sign predictor is initialized separately when requested.
        self.sign_predictor = None

        print("SignBridge AI initialized successfully.")
        print("Device:", self.device)
        print("Emotion architecture:", self.emotion_architecture)
        print("Emotion classes:", self.emotion_classes)

    def _load_emotion_model(self):

        emotion_data = self.models["emotion_recognition"]

        architecture = emotion_data["architecture"]

        # Support both names used in the notebook/export versions.
        if architecture == "ResNet18":
            architecture = "ResNet18Emotion"

        num_classes = emotion_data["num_classes"]
        version = emotion_data.get("model_version", 1)

        self.emotion_architecture = architecture

        self.emotion_classes = emotion_data["class_names"]

        self.emotion_model = build_emotion_model(
            architecture=architecture,
            num_classes=num_classes,
            version=version
        )

        self.emotion_model.load_state_dict(
            emotion_data["state_dict"]
        )

        self.emotion_model.to(self.device)
        self.emotion_model.eval()


    @staticmethod
    def preprocess_emotion_image(image):

        if isinstance(image, (str, Path)):
            image = cv2.imread(str(image))

            if image is None:
                raise ValueError("Unable to read the input image.")

        if isinstance(image, Image.Image):
            image = np.array(image)

        if not isinstance(image, np.ndarray):
            raise TypeError(
                "Image must be a path, PIL image or NumPy array."
            )

        # Convert to grayscale.
        if image.ndim == 3:

            if image.shape[2] == 4:
                image = cv2.cvtColor(
                    image, cv2.COLOR_BGRA2GRAY
                )
            elif image.shape[2] == 3:
                image = cv2.cvtColor(
                    image, cv2.COLOR_BGR2GRAY
                )

        if image.ndim != 2:
            raise ValueError("Expected a grayscale or color image.")

        # Match notebook preprocessing.
        image = cv2.resize(
            image,
            (48, 48),
            interpolation=cv2.INTER_AREA
        )

        image = image.astype(np.float32) / 255.0

        tensor = torch.from_numpy(image)
        tensor = tensor.unsqueeze(0).unsqueeze(0)

        return tensor

    def predict_emotion(self, image, top_k=3):

        tensor = self.preprocess_emotion_image(image)
        tensor = tensor.to(self.device)

        with torch.inference_mode():

            logits = self.emotion_model(tensor)

            probabilities = F.softmax(logits, dim=1)[0]

            k = min(top_k, len(self.emotion_classes))

            values, indices = torch.topk(
                probabilities,
                k=k
            )

        predictions = []

        for confidence, index in zip(values, indices):

            predictions.append({
                "emotion": self.emotion_classes[index.item()],
                "confidence": round(
                    confidence.item() * 100, 2
                )
            })

        return {
            "predicted_emotion": predictions[0]["emotion"],
            "confidence": predictions[0]["confidence"],
            "top_predictions": predictions
        }


    def load_sign_model(self):

        if self.sign_predictor is not None:
            return self.sign_predictor

        if not self.sign_repo_path.exists():
            raise FileNotFoundError(
                "The original WLASL sign_recognition repository "
                "folder is required. Preserve its i3d_modern "
                "directory and i3d_predictor.py file."
            )

        sign_data = self.models["sign_recognition"]

        checkpoint_file = (
            self.sign_repo_path / "wlasl_i3d_pretrained.pt"
        )

        class_file = (
            self.sign_repo_path / "wlasl_class_list.txt"
        )

        # Restore checkpoint from the combined package
        # if the original checkpoint file is not present.
        if not checkpoint_file.exists():

            torch.save(
                sign_data["checkpoint"],
                checkpoint_file
            )

        # Restore class list if necessary.
        if not class_file.exists():

            class_file.write_text(
                sign_data["class_names"],
                encoding="utf-8"
            )

        # Import the original predictor.
        sys.path.insert(
            0,
            str(self.sign_repo_path.resolve())
        )

        from i3d_predictor import I3DSignPredictor

        self.sign_predictor = I3DSignPredictor()

        return self.sign_predictor

    def predict_sign(self, video_path, top_k=5):

        video_path = Path(video_path)

        if not video_path.exists():
            raise FileNotFoundError(
                f"Video not found: {video_path}"
            )

        predictor = self.load_sign_model()

        result = predictor.predict_video(
            str(video_path),
            top_k=top_k
        )

        return {
            "predicted_sign": result["predicted"],
            "top_predictions": result["top_k"]
        }

    def model_information(self):

        return {
            "project": self.package.get(
                "project", "SignBridge AI"
            ),
            "version": self.package.get("version"),
            "emotion_architecture": self.emotion_architecture,
            "emotion_classes": self.emotion_classes,
            "sign_architecture": "I3D",
            "sign_dataset": "WLASL2000",
            "device": str(self.device)
        }



if __name__ == "__main__":

    ai = SignBridgeInference(
        model_path="models/SignBridgeAI_Complete.pth",
        sign_repo_path="sign_recognition"
    )

    print("\nModel information:")
    print(ai.model_information())

    # Test emotion recognition:
    # result = ai.predict_emotion("test_face.jpg")
    # print(result)

    # Test ASL sign recognition:
    # result = ai.predict_sign("test_sign.mp4", top_k=5)
    # print(result)
