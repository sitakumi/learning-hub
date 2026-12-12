import { IsInt, Max, Min } from 'class-validator';

export class AddBookDto { @IsInt() @Min(1) bookId: number; }
export class ProgressDto { @IsInt() @Min(0) currentPage: number; }
export class GoalDto { @IsInt() @Min(1) @Max(365) goal: number; }
