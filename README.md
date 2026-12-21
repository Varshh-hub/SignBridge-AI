# SignBridge AI – Real-Time Indian Sign Language & Emotion Recognition

**Bridging communication through Artificial Intelligence, Computer Vision, and Accessibility.**

 **Live Demo:** [https://signbridgeai.varshaa.tech/](https://signbridgeai.varshaa.tech/)

## Overview

SignBridge AI is an AI-powered sign language and facial emotion recognition system designed to make communication more accessible for people with hearing and speech impairments.

The project combines **Indian Sign Language (ISL) recognition, hand gesture detection, and facial emotion recognition** to interpret visual communication and convert recognized signs into readable text.

It uses a pre-trained sign language recognition model based on the WLASL (Word-Level American Sign Language) research ecosystem, which has been adapted to recognize Indian Sign Language through Transfer Learning.

The system also incorporates facial emotion recognition to identify human expressions alongside sign language communication.

The long-term vision is to develop SignBridge AI into an interactive learning platform that helps deaf and speech-impaired children learn Indian Sign Language through visual demonstrations, real-time recognition, and accessible feedback.

## Key Features

- **Indian Sign Language Recognition:** Recognizes trained ISL alphabet and number signs (A–Z and 1–9).
- **Real-Time Hand Gesture Detection:** Identifies commonly used everyday hand gestures.
- **Transfer Learning:** Adapts a pre-trained sign language recognition model to Indian Sign Language.
- **Facial Emotion Recognition:** Detects seven facial expressions: Happy, Sad, Angry, Neutral, Surprise, Fear, and Disgust.
- **Text Conversion:** Converts recognized signs into their corresponding written representations.
- **Sentence Builder:** Combines recognized signs to construct readable text.
- **Text-to-Speech:** Converts generated text into spoken output.
- **Live Camera Detection:** Uses webcam input for real-time sign and gesture recognition.
- **Sign Reference Gallery:** Provides visual references to help users explore and practise signs.
- **Privacy-Focused Processing:** Processes camera input directly in the browser without uploading video recordings to a server.

## Machine Learning Approach

### 1. Sign Language Recognition – Transfer Learning

The project uses a pre-trained sign language recognition model associated with the WLASL research ecosystem.

Rather than building an entirely new model from scratch, transfer learning is used to adapt the pre-trained model to recognize Indian Sign Language.

This approach allows the model to reuse previously learned visual representations while learning the target ISL sign classes.

**Workflow:**
1. Start with a pre-trained sign language recognition model.
2. Prepare Indian Sign Language training data.
3. Adapt and fine-tune the model using transfer learning.
4. Train the model to recognize the selected ISL signs.
5. Use the trained model for sign recognition and text conversion.

### 2. Facial Emotion Recognition

A facial emotion recognition model is incorporated to identify facial expressions from visual input.

The system recognizes seven basic emotion categories:

- Happy
- Sad
- Angry
- Neutral
- Surprise
- Fear
- Disgust

The objective is to complement sign language recognition with emotional context, making communication more expressive.

### 3. Real-Time Recognition

The application uses camera input to identify hand signs and facial expressions and presents the recognition results through its web interface.

Recognized ISL signs are converted into their corresponding written representations, allowing users to build readable messages.

## Technology Stack

The project brings together the following areas of technology:

- **Programming:** Python, JavaScript
- **Artificial Intelligence:** Machine Learning, Deep Learning, Transfer Learning
- **Computer Vision:** Real-Time Hand Tracking, Facial Recognition
- **Sign Language:** Indian Sign Language (ISL), WLASL-based Pre-trained Model
- **Emotion Recognition:** Facial Emotion Classification
- **Web Development:** HTML, CSS, JavaScript
- **Deployment:** Web-Based Application

## How It Works

1. Open the SignBridge AI web application.
2. Navigate to Live Detection.
3. Allow access to the device camera.
4. Select the required detection mode.
5. Perform an Indian Sign Language sign or hand gesture.
6. The recognition system identifies the sign and displays its corresponding written representation.
7. Facial emotion recognition can identify the user's facial expression alongside the sign.

## Future Enhancements

The ultimate goal of SignBridge AI is to become an interactive Indian Sign Language learning application for deaf and speech-impaired children.

Planned enhancements include:

- **Emotion-Aware Sign Interpretation:** Display the emotion associated with a sign or expression alongside its written meaning.
- **Interactive Learning Modules:** Introduce structured lessons to help children learn Indian Sign Language.
- **Visual Sign Demonstrations:** Provide visual demonstrations of signs for easier understanding and practice.
- **Learning Progress Tracking:** Monitor learning progress and recognition accuracy.
- **Interactive Practice Sessions:** Allow learners to perform signs and receive instant feedback.
- **Expanded ISL Vocabulary:** Gradually increase the number of supported signs and expressions.
- **Child-Friendly Interface:** Develop an accessible, engaging, and easy-to-use learning environment.

## Project Vision

Communication should never be a barrier to learning, understanding, or expressing emotions.

SignBridge AI is an ongoing attempt to combine Artificial Intelligence and Computer Vision to make Indian Sign Language more accessible.

Beyond translating signs into text, the vision is to create a platform where children can learn, practise, communicate, and express themselves with confidence.

## Live Application

Explore the project:

**[SignBridge AI – Try the Live Application](https://signbridgeai.varshaa.tech/)**

## Developer

**Varsha A.**

B.Sc. Artificial Intelligence and Machine Learning | Aspiring AI/ML Engineer

- Portfolio: [varshaa.tech](https://varshaa.tech)
- GitHub: [Varshh-hub](https://github.com/Varshh-hub)
- LinkedIn: [Varsha A.](https://linkedin.com/in/varsha-a-4038ab290/)

---

*Built with a vision to make communication more accessible through AI.*
