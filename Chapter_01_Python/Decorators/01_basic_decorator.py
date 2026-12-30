# it will increase the code reusability


def add_security(func):
    def wrapper():
        print("1. Before the function is called")
        print("2. Add Helmet, Dashcash, gloves")
        func()
        print("3. After the function is called")
        print("4. Secure driving, leave all the items")
    return wrapper

@add_security
def drive_ola_scooter(): #normal function
    print("I am driving a scooter")
drive_ola_scooter()

