# Face Detection

Face Detection Systems are one of the most common uses of Artificial Intelligence. Meanwhile, security and robotics implement it in an inconspicuous way — we use Face Detection every time we take a photo or upload content to social media.

It has become part of our lives, and most people don't even notice what's behind it.

## Face Detection with Python

### What is Face Detection?

Face Detection can seem simple, but it's not. It's a technology capable of identifying and verifying people from images or video frames. It's similar, in some ways, to fingerprint or iris recognition systems.

So what does all this mean? Face Detection is possible for everyone who knows how to code. Developers and programmers can achieve it. They will only need a library, for example OpenCV. They also will need a programming language, for example Python.

### How does it work?

That can sound simple for Face Detection, and it is. OpenCV can search for faces within a picture using [machine learning](./machine-learning.md) algorithms.

But the process is tricky, because faces are complicated. There are thousands and thousands of small patterns and features that must match.

Machine learning algorithms have tasks called classifiers. Classifiers identify the face using thousands of smaller, bite-sized tasks, and that way it's easier to do.

Imagine this: a face can have 6,000 or more classifiers, and all must match for a face to be detected. The algorithm starts at the top left of a picture and moves down across small blocks of data. Those 6,000 classifiers have to test it, and there are millions of calculations to do. It's pretty obvious your computer would stop if you tried this the naive way — if you had to do the work yourself, you would lose your mind.

OpenCV uses cascades to solve the problem of detecting faces in multiple stages. The algorithm can have 30 to 50 cascades and detect a face if all stages pass. This makes it possible for face recognition to be done in real time.

Cascades are XML files that contain OpenCV data, used to detect objects.

### Code example

Once OpenCV is installed and you understand it, it's time to check the result of Face Detection with Python.

```python
import cv2
import sys

imagePath = sys.argv[1]
cascPath = sys.argv[2]

faceCascade = cv2.CascadeClassifier(cascPath)

# read and convert image
image = cv2.imread(imagePath)
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

# detect faces in the image
faces = faceCascade.detectMultiScale(
    gray,
    scaleFactor=1.1,
    minNeighbors=5,
    minSize=(30, 30),
    # flags = cv2.cv.CV_HAAR_SCALE_IMAGE
)

print("Found {0} faces!".format(len(faces)))

# show face detections
for (x, y, w, h) in faces:
    cv2.rectangle(image, (x, y), (x+w, y+h), (255, 0, 0), 2)

cv2.imshow("Faces found", image)
cv2.waitKey(0)
```

When the picture is taken with a high quality camera and close to the face, it's more likely for facial recognition to be accurate.
