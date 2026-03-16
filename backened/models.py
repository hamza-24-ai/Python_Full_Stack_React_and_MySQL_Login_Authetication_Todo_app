from app import db
from datetime import datetime
from werkzeug.security import generate_password_hash,check_password_hash

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer,primary_key = True)
    username = db.Column(db.String(80),unique = True, nullable = False)
    email = db.Column(db.String(120),unique = True, nullable = False)
    password_hash = db.Column(db.String(255), nullable = False)
    created_at = db.Column(db.DateTime, default = datetime.utcnow)

    # Relationship
    todos = db.relationship("Todo", backref = "user", lazy = True, cascade = "all, delete-orphan")

    def __repr__(self):
        return f"<User {self.username}>"
    
    def set_password(self,password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self,password):
        return check_password_hash(self.password_hash,password)
    

class Todo(db.Model):
    __tablename__ = "todos"

    id = db.Column(db.Integer, primary_key = True)
    title = db.Column(db.String(500), nullable=False)
    description = db.Column(db.Text, nullable=False)
    is_completed = db.Column(db.Boolean, default = False)
    created_at = db.Column(db.DateTime, default = datetime.utcnow)
    updated_at = db.Column(db.DateTime, default = datetime.utcnow)

    # Foreign Key
    user_id = db.Column(db.Integer ,db.ForeignKey("users.id"), nullable = False)

    def __repr__(self):
        return f"<Todo {self.title}>"
