import FizzBuzz from './FizzBuzz';
describe ("Fizzbuzz", () => {
     it("deberia retornar FizzBuzz si el numero es divisible entre 3 y 5", () => {
        expect(FizzBuzz(15)).toEqual("FizzBuzz");
    });

    it ("deberia retornar Fizz si el numero es divisible entre 3", () => {
        expect(FizzBuzz(9)).toEqual("Fizz");
    });

    it("deveria retornar Buzz si el numero es divisible entre 5", () => {
        expect(FizzBuzz(10)).toEqual("Buzz");
    });

    it("deberia retornar el numero si no es divisible entre 3 o 5", () => {
        expect(FizzBuzz(7)).toEqual(7);
    });

    
    
});