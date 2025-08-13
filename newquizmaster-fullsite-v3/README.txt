NewQuizMaster — Full Site (Admin + Hub + Alien Quiz)

Deploy
------
1) Push to a new GitHub repo.
2) Connect repo to Netlify and deploy.
3) Netlify → Identity → Enable Identity → Registration: Invite only.
4) Netlify → Identity → Enable Git Gateway → Invite your email (accept invite).
5) Visit /admin to log in. Edit Site Settings (AdSense) and Quizzes; Publish.

Fixes & Notes
-------------
- Hub uses /data/quizzes.json; Alien quiz link set to /alien-quiz/alienquiz.html.
- Q9 now routes to question10.html (was going straight to results).
- Result images request square, fast Unsplash crops.
