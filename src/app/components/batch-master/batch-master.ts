import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';

@Component({
  imports: [FormsModule],
  selector: 'app-batch-master',
  styleUrl: './batch-master.css',
  templateUrl: './batch-master.html',
})
export class BatchMaster implements OnInit {
  private httpClient = inject(HttpClient);
  batchList: any[] = [];

  batchListSignal = signal<any[]>([]);

  newBatchObj: any = {
    batchId: 0,
    batchName: '',
    createdDate: '',
  };

  isUpdateVisible = false;
  constructor(private http: HttpClient) {
    console.log('Constructor called');
  }

  ngOnInit(): void {
    console.log('On Page Load');
    this.getAllBatches();
  }

  getAllBatches() {
    this.http.get('https://api.freeprojectapi.com/api/FeesTracking/batches').subscribe({
      next: (response: any) => {
        this.batchListSignal.set(response);
      },
      error: (err: any) => {},
    });
  }

  onSaveBatch() {
    this.http
      .post('https://api.freeprojectapi.com/api/FeesTracking/batches', this.newBatchObj)
      .subscribe({
        next: (response: any) => {
          alert('Batch created');
          this.getAllBatches();
        },
        error: (err: any) => {
          alert('Api Error : ' + err.error.message);
        },
      });
  }

  OnEdit(batch: any) {
    this.isUpdateVisible = true;
    this.newBatchObj = { ...batch };
  }

  onUpdateBatch(batch: any) {
    this.isUpdateVisible = false;
    this.http
      .put(
        'https://api.freeprojectapi.com/api/FeesTracking/batches/' + batch.batchId,
        this.newBatchObj,
      )
      .subscribe({
        next: (response: any) => {
          alert('Batch updated');
          this.getAllBatches();
        },
        error: (err: any) => {
          alert('Api Error : ' + err.error.message);
        },
      });
  }

  OnDelete(batch: any) {
    const isConfirm = confirm('Are u sure u want to delete this record?');
    if (isConfirm) {
      this.http
        .delete('https://api.freeprojectapi.com/api/FeesTracking/batches/' + batch.batchId)
        .subscribe({
          next: (response: any) => {
            alert('Batch deleted');
            this.getAllBatches();
          },
          error: (err: any) => {
            alert('Api Error : ' + err.error.message);
          },
        });
    } else {
    }
  }
}
