import os
import psycopg2
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
CORS(app)

DB_HOST = os.getenv("DB_HOST")
DB_PORT = os.getenv("DB_PORT")
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_NAME = os.getenv("DB_NAME")

conn = psycopg2.connect(
    host=DB_HOST,
    database=DB_NAME,
    user=DB_USER,
    password=DB_PASSWORD,
    port=DB_PORT
)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS data_table (
    id SERIAL PRIMARY KEY,
    value TEXT NOT NULL
)
""")
conn.commit()

@app.route('/save', methods=['POST'])
def save_data():
    data = request.json.get('value')
    if not data:
        return jsonify({'error': 'No value provided'}), 400
    cursor.execute("INSERT INTO data_table (value) VALUES (%s)", (data,))
    conn.commit()
    return jsonify({'message': 'Data saved successfully'}), 200

@app.route('/retrieve', methods=['GET'])
def retrieve_data():
    cursor.execute("SELECT value FROM data_table")
    rows = cursor.fetchall()
    values = [row[0] for row in rows]
    return jsonify(values)

if __name__ == '__main__':
    app.run(host='0.0.0.0', debug=True)
