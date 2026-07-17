var app = angular.module("portfolioApp",["ngRoute"]);

app.config(function($routeProvider){

$routeProvider

.when("/",{

template:`

<div class="hero">

<div>

<img src="your-image.png" class="profile-img">

<h1>{{personal.name}}</h1>

<h4>{{personal.title}}</h4>

<p>{{personal.about}}</p>

<div class="mt-3">

<a href="{{personal.linkedin}}" target="_blank">
<i class="fab fa-linkedin fa-2x m-2"></i>
</a>

<a href="{{personal.github}}" target="_blank">
<i class="fab fa-github fa-2x m-2"></i>
</a>

</div>

</div>

</div>

`

})

.when("/skills",{

template:`

<div class="section">

<h2>Technical Skills</h2>

<div>

<span class="skill" ng-repeat="skill in skills">

{{skill}}

</span>

</div>

</div>

`

})

.when("/education",{

template:`

<div class="section">

<h2>Education</h2>

<div class="row justify-content-center">

<div class="col-md-6 d-flex justify-content-center" ng-repeat="edu in education">

<div class="card text-center w-100">

<h5>{{edu.degree}}</h5>

<p>{{edu.institution}}</p>

<b>{{edu.year}}</b>

</div>

</div>

</div>

</div>

`

})

.when("/certificates",{

template:`

<div class="section">

<h2>Certifications</h2>

<div class="row">

<div class="col-md-4" ng-repeat="cert in certificates">

<div class="card">

<img ng-src="{{cert.image}}" class="cert-img">

<h5>{{cert.title}}</h5>

<p>{{cert.description}}</p>

</div>

</div>

</div>

</div>

`

})

.when("/projects",{

template:`

<div class="section">

<h2>Projects</h2>

<div class="row">

<div class="col-md-4" ng-repeat="project in projects">

<div class="card">

<h5>{{project.title}}</h5>

<p>{{project.description}}</p>

</div>

</div>

</div>

</div>

`

})

.when("/contact",{

template:`

<div class="section">

<h2>Contact Me</h2>

<form class="col-md-6 mx-auto"
ng-submit="submitForm()">

<input type="text"
class="form-control mb-3"
placeholder="Name"
ng-model="contact.name"
required>

<input type="email"
class="form-control mb-3"
placeholder="Email"
ng-model="contact.email"
required>

<textarea class="form-control mb-3"
placeholder="Message"
ng-model="contact.message"
required></textarea>

<button class="btn btn-primary w-100">

Send Message

</button>

</form>

<p class="text-success mt-3">

{{successMessage}}

</p>

</div>

`

})

.otherwise({

redirectTo:"/"

});

});

app.controller("MainController",function($scope){

$scope.personal={

name:"Rangwani Vinanti Manish",

title:"Aspiring Data Analyst",

about:"Passionate about analyzing data and creating insights using Python, SQL and Power BI.",

linkedin:"https://linkedin.com",

github:"https://github.com"

};

$scope.skills=[

"Python","SQL","Power BI","Excel","Pandas","NumPy","Matplotlib","HTML","CSS"

];

$scope.education=[

{

degree:"Bachelor of Engineering (IT)",

institution:"SAL Engineering & Technical Institute",

year:"2023 - 2027"

},

{

degree:"Higher Secondary Education (12th Science)",

institution:"Som Lalit School",

year:"2021 - 2023"

}

];

$scope.certificates=[

{

title:"Python Certification",

description:"Data Analysis using Python",

image:"certi2.png"

},

{

title:"MySQL Certification",

description:"Database Management",

image:"certi1.png"

},

{

title:"Power BI Certification",

description:"Business Intelligence",

image:"certi3.png"

}

];

$scope.projects=[

{

title:"Sales Dashboard",

description:"Interactive Power BI dashboard for sales insights."

},

{

title:"QR Scan Waiter",

description:"Restaurant ordering system using QR code."

},

{

title:"Portfolio Website",

description:"AngularJS single page portfolio."

}

];

$scope.submitForm=function(){

$scope.successMessage="Thank you "+$scope.contact.name+"!";

$scope.contact={};

};

});