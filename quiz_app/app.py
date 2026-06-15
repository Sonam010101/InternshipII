from flask import Flask, render_template, request, redirect, session
import sqlite3

app = Flask(__name__)
app.secret_key = "secret123"

# DATABASE INITIALIZATION
def init_db():
    conn = sqlite3.connect("database.db")
    
    conn.execute("""
    CREATE TABLE IF NOT EXISTS Users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT,
        email TEXT,
        password TEXT
    )
    """)

    conn.execute("""
    CREATE TABLE IF NOT EXISTS Quizzes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT
    )
    """)

    conn.execute("""
    CREATE TABLE IF NOT EXISTS Questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        quiz_id INTEGER,
        question TEXT,
        option1 TEXT,
        option2 TEXT,
        option3 TEXT,
        option4 TEXT,
        correct TEXT
    )
    """)

    conn.commit()
    conn.close()


# HOME
@app.route("/")
def home():
    return render_template("index.html")


# REGISTER
@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        user = request.form["username"]
        email = request.form["email"]
        pwd = request.form["password"]

        conn = sqlite3.connect("database.db")
        conn.execute(
            "INSERT INTO Users(username, email, password) VALUES (?, ?, ?)",
            (user, email, pwd)
        )
        conn.commit()
        conn.close()

        return redirect("/login")

    return render_template("register.html")


# LOGIN
@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        user = request.form["username"]
        pwd = request.form["password"]

        conn = sqlite3.connect("database.db")
        data = conn.execute(
            "SELECT * FROM Users WHERE username=? AND password=?",
            (user, pwd)
        ).fetchone()
        conn.close()

        if data:
            session["user"] = user
            return redirect("/")
    return render_template("login.html")


# CREATE QUIZ
@app.route("/create", methods=["GET", "POST"])
def create_quiz():
    if request.method == "POST":
        title = request.form["title"]

        conn = sqlite3.connect("database.db")
        cursor = conn.cursor()

        cursor.execute("INSERT INTO Quizzes(title) VALUES (?)", (title,))
        quiz_id = cursor.lastrowid

        questions = request.form.getlist("question")
        op1 = request.form.getlist("op1")
        op2 = request.form.getlist("op2")
        op3 = request.form.getlist("op3")
        op4 = request.form.getlist("op4")
        correct = request.form.getlist("correct")

        for i in range(len(questions)):
            conn.execute("""
            INSERT INTO Questions(quiz_id, question, option1, option2, option3, option4, correct)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (quiz_id, questions[i], op1[i], op2[i], op3[i], op4[i], correct[i]))

        conn.commit()
        conn.close()

        return redirect("/quiz_list")

    return render_template("create_quiz.html")


# QUIZ LIST
@app.route("/quiz_list")
def quiz_list():
    conn = sqlite3.connect("database.db")
    quizzes = conn.execute("SELECT * FROM Quizzes").fetchall()
    conn.close()

    return render_template("quiz_list.html", quizzes=quizzes)


# TAKE QUIZ
@app.route("/quiz/<int:quiz_id>", methods=["GET", "POST"])
def take_quiz(quiz_id):
    conn = sqlite3.connect("database.db")
    questions = conn.execute(
        "SELECT * FROM Questions WHERE quiz_id=?",
        (quiz_id,)
    ).fetchall()

    if request.method == "POST":
        score = 0
        results = []

        for q in questions:
            selected = request.form.get(str(q[0]))
            correct_answer = q[7]

            if selected == correct_answer:
                score += 1

            results.append({
                "question": q[2],
                "selected": selected,
                "correct": correct_answer
            })

        conn.close()

        return render_template(
            "result.html",
            score=score,
            total=len(questions),
            results=results
        )

    conn.close()
    return render_template("take_quiz.html", questions=questions)


# LOGOUT
@app.route("/logout")
def logout():
    session.pop("user", None)
    return redirect("/")


# RUN APP
if __name__ == "__main__":
    init_db()   
    app.run(debug=True)