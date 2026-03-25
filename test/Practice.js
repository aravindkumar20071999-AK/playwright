//console.log('====operators===')

num1=10
num2=2
console.log(num1+num2);
console.log(num1-num2);
console.log(num1*num2);
console.log(num1/num2);

console.log('====assginment===')

num1=20
num2=30
//=,+=,-=,*=,/=

console.log(num1+=num2)
console.log(num1/num2)

console.log('====comparison===')

//>,<,>=,<=,==

num1=40
num2=55
console.log(num1>num2);
console.log(num1<num2);
console.log(num1>=num2);
console.log(num1<=num2);
console.log(num1==num2)

console.log('===logical===')

//&& || (or)
num3=10
num4=5

10>=5 && 5>=10
console.log(num3>=num4 && num4>=num3)

console.log(num4>=num3|| num3>=num4)

console.log('====conditionl statement====')

mark=70
if(mark>=90 && mark<=100);{ 
    
    console.log('A+','Grade')
};

elseif(mark>=80 && mark<=90);{
    
    console.log('B','Grade')
    
};

console.log('===break*continue===')

for(i=1;i<=10;i=++);{
    if(i=5){
        break;
    }
};
console.log(i)