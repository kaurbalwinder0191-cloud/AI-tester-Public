a = int(input("Input side a:"))
b = int(input ("Input side b:"))
c =int(input("Input side c:"))
if a==b==c:
    print("The triangle is equilateral.")
elif a==b or b==c or a==c:
        print("The triangle is isosceles.")
else:
        print("The triangle is scalene.")