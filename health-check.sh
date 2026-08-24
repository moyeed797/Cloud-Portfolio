#!/bin/bash

URL="http://localhost:8081"

STATUS=$(curl -s -o /dev/null -w "%{http_code}" $URL)

if [ "$STATUS" -eq 200 ]; then
    echo "Portfolio is healthy - HTTP $STATUS"
else
    echo "Portfolio is down - HTTP $STATUS"
fi