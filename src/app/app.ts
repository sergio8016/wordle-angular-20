import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  readonly ROWS = 6;
  readonly COLS = 5;

  dictionary: string[] = ['apple', 'grape', 'mango', 'berry', 'peach', 'lemon'];

  currentRow = 0;
  currentCol = 0;

  grid: string[][] = Array.from({ length: this.ROWS }, () =>
    Array(this.COLS).fill('')
  );

  result: ('match' | 'present' | 'absent' | '')[][] = Array.from(
    { length: this.ROWS },
    () => Array(this.COLS).fill('')
  );

  @HostListener('document:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent) {
    const key = event.key.toUpperCase();

    if (this.currentRow >= this.ROWS) return;

    if (event.key === 'Backspace') {
      if (this.currentCol > 0) {
        this.currentCol--;
        this.grid[this.currentRow][this.currentCol] = '';
      }
      event.preventDefault();
      return;
    }

    if (!/^[A-Z]$/.test(key)) return;

    if (this.currentCol < this.COLS) {
      this.grid[this.currentRow][this.currentCol] = key;
      this.currentCol++;
    }

    if (this.currentCol === this.COLS) {
      this.validateRow(this.currentRow);
      this.currentRow++;
      this.currentCol = 0;
    }
  }

  validateRow(row: number) {
    const guess = this.grid[row];
    const word = this.dictionary[row].toUpperCase().split('');

    guess.forEach((letter, col) => {
      if (letter === word[col]) {
        this.result[row][col] = 'match';
      } else if (word.includes(letter)) {
        this.result[row][col] = 'present';
      } else {
        this.result[row][col] = 'absent';
      }
    });
  }
}
