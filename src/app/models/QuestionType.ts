export class QuestionType {
    id: number;
    name: string;
    isActive: boolean;

    constructor(data:any){
        this.id = data.id;
        this.name = data.name;
        this.isActive = data.isActive;
    }
}