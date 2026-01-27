function calculate(j,operator,k) {
    switch (operator) {
        case '+':
            console.log(j + k);
            break;
        case '-':
            console.log(j - k);
            break;
        case '*':
            console.log(j * k);
            break;
        case '/':
            console.log(j / k);
            break;
        case  '%':
            console.log(j % k);
            break;
}
    }
    calculate(6,'+',3);
    calculate(6,'-',3);
    calculate(6,'*',3);
    calculate(6,'/',3);