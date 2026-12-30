# Read a number from the user and print it back.
# Shows a friendly message instead of crashing when the input is not a whole number.

try:
    a = int(input("Enter a number: "))
    print("You entered:", a)
except ValueError:
    print("That is not a valid whole number.")
