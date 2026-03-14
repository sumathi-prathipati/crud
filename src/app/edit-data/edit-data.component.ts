import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SheetService } from '../services/sheet.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-data',
  templateUrl: './edit-data.component.html',
  styleUrls: ['./edit-data.component.css']
})
export class EditDataComponent implements OnInit {
  updateSheetForm!: FormGroup;
  name!:string;
  data!:any

  constructor(
    private formBuilder: FormBuilder,
    private service: SheetService,
    private router: Router,
    private actRoute: ActivatedRoute
  ) {
    this.updateSheetForm = this.formBuilder.group({
      name: ['', Validators.required],
      platform: ['', Validators.required],
      technology: ['', Validators.required],
      link: ['', Validators.required],

    });
  }
  ngOnInit() {
  this.actRoute.params.subscribe((params) => {
    this.name = params['name'];
    console.log("Route name=", this.name);

    if (this.name) {
      this.service.getSheetDataByName(this.name).subscribe((res: any) => {
  if (res && res.length > 0) {
    this.data = res[0]; 
    console.log("Data fetched from sheet:", this.data);
    this.updateSheetForm.patchValue({
      name: this.data.name,
      platform: this.data.platform,
      technology: this.data.technology,
      link: this.data.link
    });
  } else {
    console.error("No matching record found in the sheet.");
  }
});
    }
  });
}
  onSubmit(){
    const name = this.updateSheetForm.value.name;
    const platform = this.updateSheetForm.value.platform;
    const technology = this.updateSheetForm.value.technology;
    const link = this.updateSheetForm.value.link;

    console.log(this.updateSheetForm.value);
    this.service.updateSheet(this.name,platform,technology,link).subscribe({
      next:(res)=>{
        if(res){
          this.router.navigate(['/list-data'])
        }
      },
      error:(err)=>{
        console.log(err);
      },
    });
  }
}
