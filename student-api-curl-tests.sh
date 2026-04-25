#!/bin/bash

BASE_URL="http://localhost:3000"

# 1) Health check
curl -i "$BASE_URL/"

echo -e "\n\n"

# 2) Create a new student
curl -i -X POST "$BASE_URL/students" \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","age":21,"city":"London"}'

echo -e "\n\n"

# 3) Get all students
curl -i "$BASE_URL/students"

echo -e "\n\n"

# 4) Replace <studentId> with the real ID from the create response
# curl -i "$BASE_URL/students/<studentId>"

echo "Replace <studentId> with a real _id value to test GET, PUT, DELETE"
