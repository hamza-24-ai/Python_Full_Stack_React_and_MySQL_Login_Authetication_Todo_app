from flask import jsonify,request
from app import app,db
from models import User,Todo
from flask_jwt_extended import create_access_token,jwt_required,get_jwt_identity

@app.route("/register", methods=["POST"])

def register():
    data = request.get_json()
    
    if not data :
        return jsonify({'message' : 'Data cannot stored'}),500

    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    # check if username already exist
    user_exist = User.query.filter_by(username = username).first()

    if user_exist:
        return jsonify({ "message":"User Already Exist " }),400

    # check if user already exist 
    userexisting  = User.query.filter_by(email = email).first()

    if userexisting:
        return jsonify({ "message":"User Already Exist " }),400
    
    user = User(username=username,email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    return jsonify({"message":"User Created Succesfully"}),201

@app.route('/login',methods=['POST'])
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email = email).first()

    if user and user.check_password(password):
        access_token = create_access_token(identity=str(user.id))
        return jsonify({
                            'message':'Login successful',
                            'access_token' : access_token
                        }),200
    
    return jsonify({'message':' Inavalid password or email'}),401

@app.route('/todos',methods=['POST'])
@jwt_required()
def create_todo():
    data = request.get_json()

    user_id = int(get_jwt_identity())
    title = data.get("title")
    description = data.get("description")

    if not title:
        return jsonify({'message':'Tilte is required'}),400
    
    user = User.query.get(user_id)

    if not user:
        return jsonify({"message":"User does not exist"}),404
    
    todo = Todo(user_id = user_id, title=title, description = description)

    db.session.add(todo)
    db.session.commit()

    return jsonify(
        {
            'id' : todo.id,
            'title':todo.title,
            'description':todo.description,
            'is_completed':todo.is_completed,
            'created_at':todo.created_at
        }
    )

@app.route('/todos', methods = ['GET'] )
@jwt_required()
def get_todo():
    # Getting User_id from auth
    user_id = int(get_jwt_identity())
    
    user = User.query.get(user_id)

    if not user:
        return jsonify({'message':'User not found'}),404
    
    todos = Todo.query.filter_by(user_id = user_id).all()

    todo_list = []

    for todo in todos:
        todo_list.append(
            {
                'id' : todo.id,
                'title' : todo.title,
                'description' : todo.description,
                'is_completed' : todo.is_completed,
                "created_at" : todo.created_at,
                'updated_at' : todo.updated_at
            }
        )

    return jsonify(todo_list),200

@app.route('/todos/<int:id>', methods = ['PUT'])
@jwt_required()
def update_todo(id):
    data = request.get_json()
    user_id = int(get_jwt_identity())
    todo = Todo.query.get(id)

    if not todo:
        return jsonify({'message' : 'Todo List not found'}),404


    if user_id and todo.user_id != user_id:
        return jsonify({'message' : 'unauthorized'}),401
    
    title = data.get('title')
    description = data.get('description')
    is_completed = data.get('is_completed')

    if title is not None:
        todo.title = title
    
    if description is not None:
        todo.description = description

    if is_completed is not None:
        todo.is_completed = is_completed
    
    db.session.commit()

    return jsonify(
        {
            'id' : todo.id,
            'title' : todo.title,
            'description' : todo.description,
            'is_completed' : todo.is_completed,
            'created_at' : todo.created_at,
            'updated_at' : todo.updated_at
        }
    ),200


@app.route('/todos/<int:id>', methods = ['DELETE'])
@jwt_required()
def delete_todo(id):
    todo = Todo.query.get(id)

    if not todo:
        return jsonify({'message' : 'Todo not found' }),404
    
    user_id  = int(get_jwt_identity())

    if user_id and todo.user_id != user_id:
        return jsonify({'message' : 'Unauthorized'}),401
    
    db.session.delete(todo) 
    db.session.commit()

    return jsonify({'message' : f'Todo {id} deleted successfully'}),200


