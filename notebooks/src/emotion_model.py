

"""
SignBridge AI
Facial Emotion Recognition Architectures

Architectures reproduced from the training notebook:
1. EmotionCNN — Baseline CNN
2. EmotionCNN — Deeper CNN with BatchNorm
3. EmotionCNN — Augmentation + Class Weights
4. ResNet18Emotion — Pretrained ResNet18
"""

import torch
import torch.nn as nn
import torch.nn.functional as F
from torchvision import models


class EmotionCNN(nn.Module):
    """CNN architectures used in experiments 1, 2 and 3."""

    def __init__(self, version=1, num_classes=7):
        super().__init__()

        if version == 1:
            self.features = nn.Sequential(
                nn.Conv2d(1, 16, 3, padding=1),
                nn.ReLU(),
                nn.MaxPool2d(2),

                nn.Conv2d(16, 32, 3, padding=1),
                nn.ReLU(),
                nn.MaxPool2d(2),

                nn.Conv2d(32, 64, 3, padding=1),
                nn.ReLU(),
                nn.MaxPool2d(2),

                nn.AdaptiveAvgPool2d((3, 3))
            )

            self.classifier = nn.Sequential(
                nn.Flatten(),
                nn.Linear(64 * 3 * 3, 128),
                nn.ReLU(),
                nn.Linear(128, num_classes)
            )

        elif version in (2, 3):
            self.features = nn.Sequential(
                nn.Conv2d(1, 32, 3, padding=1),
                nn.BatchNorm2d(32),
                nn.ReLU(),
                nn.MaxPool2d(2),

                nn.Conv2d(32, 64, 3, padding=1),
                nn.BatchNorm2d(64),
                nn.ReLU(),
                nn.MaxPool2d(2),

                nn.Conv2d(64, 96, 3, padding=1),
                nn.BatchNorm2d(96),
                nn.ReLU(),
                nn.MaxPool2d(2),

                nn.Conv2d(96, 128, 3, padding=1),
                nn.BatchNorm2d(128),
                nn.ReLU(),

                nn.AdaptiveAvgPool2d((2, 2))
            )

            self.classifier = nn.Sequential(
                nn.Flatten(),
                nn.Linear(128 * 2 * 2, 128),
                nn.ReLU(),
                nn.Dropout(0.40 if version == 3 else 0.25),
                nn.Linear(128, num_classes)
            )

        else:
            raise ValueError("EmotionCNN version must be 1, 2 or 3.")

    def forward(self, x):
        return self.classifier(self.features(x))


class ResNet18Emotion(nn.Module):
    """ResNet18 architecture used in experiment 4."""

    def __init__(self, num_classes=7):
        super().__init__()

        self.backbone = models.resnet18(
            weights=None
        )

        self.backbone.conv1 = nn.Conv2d(
            1,
            64,
            kernel_size=7,
            stride=2,
            padding=3,
            bias=False
        )

        self.backbone.fc = nn.Sequential(
            nn.Dropout(0.4),
            nn.Linear(512, 256),
            nn.ReLU(inplace=True),
            nn.Dropout(0.3),
            nn.Linear(256, num_classes)
        )

    def forward(self, x):
        x = F.interpolate(
            x,
            size=(224, 224),
            mode="bilinear",
            align_corners=False
        )

        return self.backbone(x)


def build_emotion_model(architecture, num_classes=7, version=1):

    if architecture == "ResNet18Emotion":
        return ResNet18Emotion(num_classes)

    if architecture == "EmotionCNN":
        return EmotionCNN(version, num_classes)

    raise ValueError(f"Unknown emotion architecture: {architecture}")
