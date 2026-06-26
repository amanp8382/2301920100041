import requests
import heapq
from datetime import datetime

ACCESS_CODE = "xxkJnk"
# Add your credentials here
EMAIL = "ramkrishna@abc.edu"
NAME = "ram krishna"
ROLL_NO = "aa1bb"
CLIENT_ID = "d9cbb699-6a27-44a5-8d59-8b1efa816da"
CLIENT_SECRET = "tVJaaaRBSeXcRXeM"
TOKEN = ""
API_URL = "http://4.224.186.213/evaluation-service/notifications"

WEIGHTS = {
    "Placement": 30,
    "Result": 20,
    "Event": 10
}
def generate_token(access_code):
    """Generate token from auth endpoint"""
    global TOKEN
    
    try:
        payload = {
            "email": EMAIL,
            "name": NAME,
            "rollNo": ROLL_NO,
            "accessCode": access_code,
            "clientID": CLIENT_ID,
            "clientSecret": CLIENT_SECRET
        }   
        print(f"Authenticating with endpoint: http://4.224.186.213/evaluation-service/auth")
        response = requests.post(
            "http://4.224.186.213/evaluation-service/auth",
            json=payload
        )
        print(f"Response Status: {response.status_code}")
        print(f"Response: {response.text}")   
        if response.status_code == 200:
            data = response.json()
            TOKEN = data.get("token") or data.get("access_token") or data.get("Token")
            print(f"✓ Token generated successfully: {TOKEN[:20] if TOKEN else 'None'}...")
            return TOKEN
        else:
            print(f"✗ Authentication failed")
            return None        
    except Exception as e:
        print(f"✗ Error: {e}")
        return None
def get_notifications():
    headers = {"Authorization": f"Bearer {TOKEN}"}
    response = requests.get(API_URL, headers=headers)
    if response.status_code == 200:
        return response.json().get("notifications", [])
    print(f"Error {response.status_code}")
    return []
def calculate_score(notification):
    type_score = WEIGHTS.get(notification["Type"], 0)
    dt = datetime.strptime(notification["Timestamp"], "%Y-%m-%d %H:%M:%S")
    recency = dt.timestamp() / 1_000_000_000
    return type_score + recency
def get_top_n(notifications, n=10):
    heap = []
    for notif in notifications:
        score = calculate_score(notif)
        heapq.heappush(heap, (score, notif["Timestamp"], notif))
        if len(heap) > n:
            heapq.heappop(heap)
    result = sorted(heap, key=lambda x: x[0], reverse=True)
    return [item[2] for item in result]
def display(notifications):
    print(f"\nTop {len(notifications)} Priority Notifications\n" + "-"*40)
    for i, notif in enumerate(notifications, 1):
        score = calculate_score(notif)
        print(f"\n#{i} [{notif['Type']}] Score: {score:.4f}")
        print(f"   Message : {notif['Message']}")
        print(f"   Time    : {notif['Timestamp']}")
        print(f"   ID      : {notif['ID']}")
if __name__ == "__main__":
    print("Generating token from access code...")
    generate_token(ACCESS_CODE)
    
    if not TOKEN:
        print("Failed to generate token. Exiting.")
    else:
        print("Fetching notifications...")
        notifications = get_notifications()
        if not notifications:
            print("No notifications found!")
        else:
            print(f"Total fetched: {len(notifications)}")
            top_10 = get_top_n(notifications, n=10)
            display(top_10)