def check_login():
    user_input = input("password:")
    if user_input == "12345":
        print("success")
    else:
        print("wrong password")

check_login()