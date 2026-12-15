import { Option } from "./Option";
import { QuestionType } from "./QuestionType";

export class Question {
    id: number;
    name: string;
    options: Option[];
    questionType: QuestionType;

    constructor(data:any){
        this.id = data.id;
        this.name = data.name;
        this.options = [];
        this.questionType = new QuestionType(data.questionType);
        data.options.forEach((o:any) => {
            this.options.push(new Option(o));
        });
    }
}