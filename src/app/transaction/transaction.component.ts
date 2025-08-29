import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { PaymentUiComponent } from '../payment-ui/payment-ui.component';

interface Transaction {
  id: string;
  type: 'incoming' | 'outgoing';
  amount: number;
  currency: string;
  description: string;
  recipient: string;
  date: Date;
  status: 'completed' | 'pending' | 'failed';
}

@Component({
  selector: 'app-transaction',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule,
    PaymentUiComponent
  ],
  templateUrl: './transaction.component.html',
  styleUrl: './transaction.component.css'
})
export class TransactionComponent implements OnInit {
  transactions: Transaction[] = [
    {
      id: 'tx1',
      type: 'outgoing',
      amount: 45.99,
      currency: 'USD',
      description: 'Coffee and Breakfast',
      recipient: 'Starbucks',
      date: new Date('2024-03-15T09:30:00'),
      status: 'completed'
    },
    {
      id: 'tx2',
      type: 'incoming',
      amount: 1200.00,
      currency: 'USD',
      description: 'Salary Payment',
      recipient: 'Tech Corp Inc.',
      date: new Date('2024-03-14T15:00:00'),
      status: 'completed'
    },
    {
      id: 'tx3',
      type: 'outgoing',
      amount: 89.99,
      currency: 'USD',
      description: 'Grocery Shopping',
      recipient: 'Whole Foods Market',
      date: new Date('2024-03-14T11:45:00'),
      status: 'completed'
    },
    {
      id: 'tx4',
      type: 'outgoing',
      amount: 9.99,
      currency: 'USD',
      description: 'Netflix Subscription',
      recipient: 'Netflix',
      date: new Date('2024-03-13T00:00:00'),
      status: 'pending'
    },
    {
      id: 'tx5',
      type: 'incoming',
      amount: 25.00,
      currency: 'USD',
      description: 'Split Bill Payment',
      recipient: 'John Smith',
      date: new Date('2024-03-12T18:20:00'),
      status: 'completed'
    }
  ];

  constructor() {
    // Sort transactions by date in descending order
    this.transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  ngOnInit(): void {}

  getStatusColor(status: string): string {
    switch (status) {
      case 'completed':
        return 'primary';
      case 'pending':
        return 'warn';
      case 'failed':
        return 'accent';
      default:
        return '';
    }
  }

  formatDate(date: Date): string {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today ' + date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday ' + date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }) + ' ' + date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  }

  trackByTransactionId(index: number, transaction: any): string {
    return transaction.id;
  }
}
