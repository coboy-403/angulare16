import { Config } from "./Config";
import { Question } from "./Question";

export class Quiz {
    id: number;
    name: string;
    description: string;
    questions: Question[];
    config:Config;

    constructor(data:any){
        this.id = data.id;
        this.name = data.name;
        this.description = data.description;
        this.config = new Config(data.config);
        this.questions = [];
        data.questions.forEach((q:any) => {
            this.questions.push(new Question(q));
        }   
    );
    }
}