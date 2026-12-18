from ultralytics import YOLO
import cv2

# Load the pretrained YOLO model
model = YOLO("yolo11n.pt")

# Open webcam
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("Error: Could not access webcam.")
    exit()

print("Object Detection and Tracking Started!")
print("Press Q to stop.")

while True:
    success, frame = cap.read()

    if not success:
        print("Unable to read webcam.")
        break

    # Detect and track objects
    results = model.track(
        frame,
        persist=True,
        tracker="bytetrack.yaml",
        verbose=False
    )

    # Display detected objects and tracking IDs
    output = results[0].plot()

    cv2.imshow("Object Detection and Tracking", output)

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()