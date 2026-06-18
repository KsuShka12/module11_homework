function checkPrime(number) {
  if (number > 1000) {
    console.log("Данные неверны");
    return;
  }
  if (number < 2 || number === 0 || number === 1) {
    console.log("Число не является простым");
    return;
  }
  // Проверяем делимость числа на все числа от 2 до √number
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      console.log("Число не является простым");
      return;
    }
  }
  console.log("Число является простым");
}