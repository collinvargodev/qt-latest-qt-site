const tutors = [
	{
		image: '/assets/qt-cdn/tutor/3.png',
		name: 'William S.',
		job_title: 'HTML',
		price: '$40/hr',
		ratings: 11,
		star: 5
	},
	{
		image: '/assets/qt-cdn/tutor/4.png',
		name: 'Gabi R.',
		job_title: 'Fitness',
		price: '$26/hr',
		ratings: 14,
		star: 5
	},
	{
		image: '/assets/qt-cdn/tutor/5.png',
		name: 'Mary S.',
		job_title: 'Makeup',
		price: '$21/hr',
		ratings: 93,
		star: 4
	},
	{
		image: '/assets/qt-cdn/tutor/6.png',
		name: 'Eric D.',
		job_title: 'Entrepreneurship',
		price: '$20/hr',
		ratings: 17,
		star: 5
	},
	{
		image: '/assets/qt-cdn/tutor/7.png',
		name: 'Maury P.',
		job_title: 'Web Design',
		price: '$35/hr',
		ratings: 75,
		star: 5
	},
	{
		image: '/assets/qt-cdn/tutor/8.png',
		name: 'lla',
		job_title: 'Arabic(ESL)',
		price: '$18/hr',
		ratings: 14,
		star: 4.5
	},
	{
		image: '/assets/qt-cdn/tutor/9.png',
		name: 'Julia S.',
		job_title: 'Dancing',
		price: '$17/hr',
		ratings: 18,
		star: 5
	},
	{
		image: '/assets/qt-cdn/tutor/10.png',
		name: 'Jake D.',
		job_title: 'Photography',
		price: '$22/hr',
		ratings: 32,
		star: 5
	},
	{
		image: '/assets/qt-cdn/tutor/11.png',
		name: 'Louis K',
		job_title: 'Hiking',
		price: '$30/hr',
		star: 5,
		ratings: 7,
		id: 11
	},
	{
		image: '/assets/qt-cdn/tutor/12.png',
		name: 'Jeremy P.',
		job_title: 'Skateboarding',
		price: '$15/hr',
		star: 4.5,
		ratings: 11,
		id: 12
	},
	{
		image: '/assets/qt-cdn/tutor/13.png',
		name: 'Julia M.',
		job_title: 'Chemistry',
		price: '$15/hr',
		ratings: 22,
		star: 5,
		id: 13
	},
	{
		image: '/assets/qt-cdn/tutor/14.png',
		name: 'Kevin W.',
		job_title: 'Rugby',
		price: '$16/hr',
		ratings: 25,
		star: 5,
		id: 14
	},
	{
		image: '/assets/qt-cdn/tutor/15.png',
		name: 'Doug R.',
		job_title: 'Business Plans',
		price: '$50/hr',
		ratings: 13,
		star: 5,
		id: 15
	},
	{
		image: '/assets/qt-cdn/tutor/16.png',
		name: 'Henry L.',
		job_title: 'Aviation',
		price: '$80/hr',
		ratings: 48,
		star: 5,
		id: 16
	},
	{
		image: '/assets/qt-cdn/tutor/17.png',
		name: 'Keith A.',
		job_title: 'Crossfit',
		price: '$25/hr',
		ratings: 41,
		star: 5,
		id: 17
	},
	{
		image: '/assets/qt-cdn/tutor/18.png',
		name: 'Andrea',
		job_title: 'Business Law',
		price: '$21/hr',
		ratings: 9,
		star: 4.8,
		id: 18
	},
	{
		image: '/assets/qt-cdn/tutor/19.png',
		name: 'Avery H.',
		job_title: 'Weddings',
		price: '$85/hr',
		ratings: 48,
		star: 4.5,
		id: 9
	},
	{
		image: '/assets/qt-cdn/tutor/20.png',
		name: 'Akira R.',
		job_title: 'Fashion',
		price: '$45/hr',
		ratings: 28,
		star: 5,
		id: 20
	},
	{
		image: '/assets/qt-cdn/tutor/21.png',
		name: 'Natalie F.',
		job_title: 'Self Care',
		price: '$10/hr',
		ratings: 29,
		star: 5,
		id: 21
	},
	{
		image: '/assets/qt-cdn/tutor/22.png',
		name: 'Louis P.',
		job_title: 'Violin',
		price: '$26/hr',
		ratings: 37,
		star: 4.5,
		id: 22
	},
	{
		image: '/assets/qt-cdn/tutor/23.png',
		name: 'Alejandro F.',
		job_title: 'Music Production',
		price: '$20/hr',
		ratings: 25,
		star: 4.85,
		id: 23
	},
	{
		image: '/assets/qt-cdn/tutor/24.png',
		name: 'Ashton H.',
		job_title: 'Theology',
		price: '$30/hr',
		ratings: 92,
		star: 5,
		id: 24
	},
	{
		image: '/assets/qt-cdn/tutor/25.png',
		name: 'Nick F.',
		job_title: 'Counseling',
		price: '$15/hr',
		ratings: 22,
		star: 5,
		id: 25
	},
	{
		image: '/assets/qt-cdn/tutor/26.png',
		name: 'Carla',
		job_title: 'Flipping Shoes',
		price: '$12/hr',
		ratings: 18,
		star: 5,
		id: 26
	},
	{
		image: '/assets/qt-cdn/tutor/27.png',
		name: 'Jessica M.',
		job_title: 'Horseback Riding',
		price: '$29/hr',
		ratings: 42,
		star: 4.8,
		id: 27
	},
	{
		image: '/assets/qt-cdn/tutor/28.png',
		name: 'Harmony P.',
		job_title: 'Mathematics',
		price: '$25/hr',
		ratings: 15,
		star: 5,
		id: 28
	},
	{
		image: '/assets/qt-cdn/tutor/29.png',
		name: 'Kenzie P.',
		job_title: 'Politics',
		price: '$18/hr',
		ratings: 19,
		star: 4,
		id: 29
	},
	{
		image: '/assets/qt-cdn/tutor/30.png',
		name: 'Carla',
		job_title: 'Jewelry Making',
		price: '$22/hr',
		ratings: 12,
		star: 5,
		id: 30
	},
	{
		image: '/assets/qt-cdn/tutor/31.png',
		name: 'Tyler E.',
		job_title: 'Fortnite',
		price: '$24/hr',
		ratings: 12,
		star: 5,
		id: 31
	},
	{
		image: '/assets/qt-cdn/tutor/32.png',
		name: 'Mark H.',
		job_title: 'Photography',
		price: '$23/hr',
		ratings: 13,
		star: 5,
		id: 32
	},
	{
		image: '/assets/qt-cdn/tutor/33.png',
		name: 'Monique U.',
		job_title: 'Modeling',
		price: '$18/hr',
		ratings: 29,
		star: 5,
		id: 33
	},
	{
		image: '/assets/qt-cdn/tutor/34.png',
		name: 'Dennis Q.',
		job_title: 'Marriage Advice',
		price: '$45/hr',
		ratings: 20,
		star: 5,
		id: 34
	},
	{
		image: '/assets/qt-cdn/tutor/35.png',
		name: 'Jimmy R.',
		job_title: 'Track & Field',
		price: '$15/hr',
		ratings: 14,
		star: 4.5,
		id: 35
	},
	{
		image: '/assets/qt-cdn/tutor/36.png',
		name: 'Jamie C.',
		job_title: 'Illustraion',
		price: '$30/hr',
		ratings: 61,
		star: 5,
		id: 36
	}
	// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Emily P emilyannepurvis',
	// 	job_title: 'Religious Studies',
	// 	price: '$25/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 37
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
	// {
	// 	image: '/assets/qt-cdn/tutor/36.png',
	// 	name: 'Jamie C.',
	// 	job_title: 'Illustraion',
	// 	price: '$30/hr',
	// 	ratings: 61,
	// 	star: 5,
	// 	id: 36
	// },
];

export default tutors;

export const LERANER_TESTIMONIALS = [
	{
		image: '/assets/qt-cdn/testimonials/1.png',
		name: 'Melinda F.',
		location: 'Columbus, OH.',
		message: "QuickTutor makes tutoring easy to schedule and pay for. My son has been doing outstanding since he connected with a tutor on the app.",
		star: 5,
		id: 1
	},
	{
		image: '/assets/qt-cdn/testimonials/2.png',
		name: 'Eric D.',
		location: 'Lakeland, FL.',
		message: "The easiest and most efficient way to learn about any topic with the tap of a button. The video calling really separates QT from the rest!",
		star: 5,
		id: 2
	},
	{
		image: '/assets/qt-cdn/testimonials/3.png',
		name: 'Terry',
		location: 'Dallas, TX.',
		message: "You can find a tutor for literally any topic with one tap. It has an unbelievable design and effortless payment system. Super rad!",
		star: 5,
		id: 3
	},
	{
		image: '/assets/qt-cdn/testimonials/4.png',
		name: 'Ana S.',
		location: 'Pittsburgh, PA.',
		message: "QuickTutor has been my life saver! It's made my pursuit for learning easier and keeps extra cash coming into my bank account!",
		star: 5,
		id: 4
	},
	{
		image: '/assets/qt-cdn/testimonials/5.png',
		name: 'Ryan W.',
		location: 'Phoenix, AZ.',
		message: "I almost dropped out due to feeling overwhelmed by the HTML in my course. QuickTutor makes everything fast and easy. 5/5.",
		star: 5,
		id: 5
	},
	{
		image: '/assets/qt-cdn/testimonials/6.png',
		name: 'David R.',
		location: 'Lakeland, FL.',
		message: 'The app is so much bigger than tutoring; it simplifies life for everyone. It may be the most valuable platform ever created.',
		star: 5,
		id: 6
	},
];

export const TUTOR_TESTIMONIALS = [
	{
		image: '/assets/qt-cdn/testimonials/7.png',
		name: 'Alivia S.',
		location: 'Allendale, MI.',
		message: "The app looks great, works very well and enables me to connect with people I never had access to. I love teaching ASL on QuickTutor!",
		star: 5,
		id: 7
	},
	{
		image: '/assets/qt-cdn/testimonials/8.png',
		name: 'Charles',
		location: 'St. Louis, MO.',
		message: "I've been able to quit my job with just three consistent clients. The app helped me turn one of my hobbies into a full-time job.",
		star: 5,
		id: 8
	},
	{
		image: '/assets/qt-cdn/testimonials/9.png',
		name: 'Brandon K.',
		location: 'Minneapolis, MN.',
		message: "In the beginning I was skeptical, it sounded too good to be true. Now, I'm a daily advocate and believer this will be the number one platform.",
		star: 5,
		id: 9
	},
	{
		image: '/assets/qt-cdn/testimonials/10.png',
		name: 'Eric S.',
		location: 'Detroit, MI.',
		message: "I’m currently a Fortnite tutor and a few weeks ago I didn't even know that was thing. The app is changing the way I viewed tutoring for sure.",
		star: 5,
		id: 10
	},
	{
		image: '/assets/qt-cdn/testimonials/11.png',
		name: 'Cody S.',
		message: "When I heard about the app my jaw dropped and I had to create a tutor account. With my career in MMA, getting clients was easy.",
		location: 'Detroit, MI.',
		star: 5,
		id: 11
	},
	{
		image: '/assets/qt-cdn/testimonials/12.png',
		name: 'Kiona F.',
		location: 'Berkley, CA.',
		message: "QuickTutor is god-sent! I can't put into words how badly the teaching and tutoring world needs this! I've earned $60 in three sessions.",
		star: 5,
		id: 12
	},
];