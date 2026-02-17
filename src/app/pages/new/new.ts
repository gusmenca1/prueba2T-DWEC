import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SeriesService } from '../../services/series';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new',
  imports: [ReactiveFormsModule],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class NewComponent {

  form = new FormGroup ({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    channel: new FormControl('', Validators.required),
    rating: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(10)])
  })
  message: string | undefined;

  constructor(private seriesService: SeriesService, private router: Router) {}

  save() {
    if (this.form.invalid) return;
    const payload = {
      title: this.form.value.title as string,
      channel: this.form.value.channel as string,
      rating: this.form.value.rating as unknown as number
    };
    this.seriesService.create(payload).subscribe(res => {
    this.message = `Serie creada con ID: ${res.id}`;
    setTimeout(() => {
    this.router.navigate(['/home']);
  }, 5000);
});
  }
  
  
}
