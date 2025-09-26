from ultralytics import YOLO

model = YOLO("yolo11x.pt")

results = model.train(data="dataset/data.yaml", epochs=100, imgsz=640)
model.save("yolo11x_trained.pt")
print(results)