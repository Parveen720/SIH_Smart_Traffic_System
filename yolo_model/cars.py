from ultralytics import YOLO
import cv2

# --- Configuration ---
MODEL_PATH = "yolo11x.pt"
VIDEO_PATH = "cars.mp4"  # Or use 0 for webcam
DISPLAY_WIDTH = 1280
DISPLAY_HEIGHT = 720
VEHICLE_CLASSES = [2, 3, 5, 7]  # car, motorcycle, bus, truck

# Load YOLOv8 model
model = YOLO(MODEL_PATH)

# Open video source
cap = cv2.VideoCapture(VIDEO_PATH) 
if not cap.isOpened():
    print(f"Error: Could not open video at {VIDEO_PATH}")
    exit()

while True:
    ret, frame = cap.read()
    if not ret:
        print("End of video stream.")
        break

    # --- Run YOLOv8 detection ---
    results = model(frame)

    # --- Count vehicles in the current frame ---
    vehicle_count = 0
    for cls_id in results[0].boxes.cls:
        if int(cls_id) in VEHICLE_CLASSES:
            vehicle_count += 1

    # --- Annotate frame with detections ---
    frame_with_boxes = results[0].plot()

    # --- Overlay vehicle count ---
    cv2.putText(frame_with_boxes,
                f"Vehicles: {vehicle_count}",
                (20, 50),
                cv2.FONT_HERSHEY_SIMPLEX,
                1.5,
                (0, 0, 255),
                3)

    # # --- Resize for consistent display ---
    # display_frame = cv2.resize(frame_with_boxes, (DISPLAY_WIDTH, DISPLAY_HEIGHT))

    # --- Show frame ---
    cv2.imshow("YOLOv8 Vehicle Count",frame_with_boxes)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
