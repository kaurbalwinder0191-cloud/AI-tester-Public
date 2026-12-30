class calculator:
    a = None
    b = None

    def __init__(self):
        print("I am default construcotr")

    def sum(self, a,b):
        return a+b
    def sub(self,a,b):
        return a-b
    def div(self,a,b):
            if self.b !=0:
                return a/b
            else:
                 return "Cannot divide by zero"
    def mul(self, a,b):
         return a*b
    def display(self):
        # a = int(input("Enter first number: "))
        # b = int(input("Enter second number: "))
        print("Addition", self.sum(a,b))
        print("Subtraction", self.sub(a,b))
        print("Division", self.div(a,b))
        print("Multiplication", self.mul(a,b))

calc = calculator()
a = int(input("Enter first number: "))
b = int(input("Enter second number: "))
calc.display()


    