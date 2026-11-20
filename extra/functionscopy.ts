//Function

function combines(a: string, b:string): string;
function combines(a: number, b:number): number;
function combines(a: number, b:string): string;
function combines(a: number, b:number, c?:string): string;
function combines(a: any,  b:any): any{

    return a + b;
}





console.log(combines("Rahul","Arora"));
console.log(combines(1,10));
console.log(combines(1,1,"Rahul"));