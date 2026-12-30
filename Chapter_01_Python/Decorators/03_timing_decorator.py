import time

def time_decor(func):
    def wrapper():
        start_time = time.time()
        func()
        end_time = time.time()
        print("Total time is: ", end_time-start_time)
    return wrapper

@time_decor
def test_ui_1():
    print("Time taken by this function 1")
    time.sleep(2)

def test_ui_2():
    print("Time taken by this function 2")
    time.sleep(5)

test_ui_1()

print("---------")

test_ui_2()
