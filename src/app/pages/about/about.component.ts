import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThreeComponent } from '../../shared/components/three/three.component';
import { experienceList } from '../projects/index';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, ThreeComponent],
  styleUrls: ['about.page.scss'],
  templateUrl: './about.page.html',
})
export default class AboutComponent {
  experience = experienceList.slice(0, 3);
  links = [
    {
      title: 'GitHub',
      link: 'https://github.com/mikalcallahan',
    },
    {
      title: 'X',
      link: 'https://x.com/mikalcallahan',
    },
  ];
}
