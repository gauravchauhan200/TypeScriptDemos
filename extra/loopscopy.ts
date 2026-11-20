//Assignment
//print the prime number between 1 and 50

function primeNumber(gnum:number)
{

    for(let i=2;i<= gnum;i++)
        {
            let isPrime = true;

            for(let j=2;j<=i/2;j++)
            {
               if(i%j == 0)
                {
                  isPrime = false;
                    break;
                }
            }
            if(isPrime==true)
            {console.log(i)}

        }
}

primeNumber(50);