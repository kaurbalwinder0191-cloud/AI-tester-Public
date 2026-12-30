li = [1,2,3,4,5]
""" print(li)
print(type(li))

li.append(10)
print(li)

li.remove(4)
print(li) 

li.extend([10,20,30,40,8])
print(li)

li[0] = "Balwinder"
print(li)

for element in li:
    print(element)

print(len(li))

li.insert(1,"Kaur")
# print(li)

li.remove(2)
print(li)

copy_li = [10,20,50]
new_copy_li = li.copy() + copy_li
print(new_copy_li)

print(li.pop())
print(li)

print(li.pop(1)) # 1 is index here
print(li.clear())

print(li.index(4))

print(li.count(4))


li.sort()
print(li)

li.sort(reverse=True)
print(li)


print(max(li))
print(min(li))
print(sum(li))

print(1 in li)

print(li.index(2))

print(li.count(3))
"""
