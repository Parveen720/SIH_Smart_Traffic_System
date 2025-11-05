from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate
from flask_cors import CORS

frontend_origin = "http://localhost:3000"

db = SQLAlchemy()
jwt = JWTManager()
migrate = Migrate()
cors = CORS(origins=[frontend_origin], supports_credentials=True)