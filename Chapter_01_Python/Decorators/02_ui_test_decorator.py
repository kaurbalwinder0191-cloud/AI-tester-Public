def before_after(func):
    def wrapper():
          print("Before ui test")
          func()
          print("Quit the browser")
    return wrapper
@before_after
def ui_test():
     print("This is the main execution")
ui_test()
