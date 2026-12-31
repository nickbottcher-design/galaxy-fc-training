// Newest first. To add a story, copy one { ... } block to the top and change the words.
// "text" can be one paragraph, or a list of paragraphs in [ ]
// "image" is optional: { src: 'photo.jpg', alt: 'What the photo shows' }, with the photo saved in the public folder. Add small: true to show it smaller (good for tall graphics)
// "link" is optional: { href: '#schedule', label: 'See the schedule' }
export const news = [
  {
    date: 'December 31, 2026',
    title: 'Baltimore Bays Galaxy: 2026 Year in Review',
    text: [
      'What a year for our Galaxy girls! 62 games. 33 wins. 234 goals. +98 goal differential. Two tournament championships.',
      'We spent most of the spring and summer playing together as one team, going 13–6 and outscoring opponents 80–26. The girls built friendships and established a foundation for our program.',
      'In the fall, we grew into two teams, giving our players more playing time and opportunities to develop.',
      'Galaxy Blue: 13–8–3, two tournament championships.',
      'Galaxy Grey: 7–9–3, a winning 5–3 EDP Futures league record, a positive goal differential.',
      'Throughout the year, we competed against some of the strongest programs in Maryland and the surrounding states. We celebrated the wins, learned from the losses and identified areas where we need to improve.',
      'In March, Galaxy Blue will head down to Richmond, Virginia, for the Jefferson Cup, one of our biggest challenges yet. We’re looking forward to seeing the girls test themselves against some great competition.',
      'Our goals for 2027 remain the same: develop every player, encourage confidence and creativity, compete at a high level and help these girls grow as teammates and young people.',
      'Thank you to our players, parents, coaches and team managers for everything you contributed throughout 2026. Happy New Year from our Galaxy family to yours!',
      'Two Teams. One Galaxy. Win or Learn.'
    ],
    image: { src: 'news-2026-year-in-review.jpg', alt: 'Baltimore Bays Galaxy 2026 Year in Review: 62 games, 33 wins, 234 goals, +98 goal differential and 2 fall tournament championships', small: true }
  },
  {
    date: 'December 30, 2026',
    title: 'Galaxy Blue finishes as runners-up at the MSA Holiday Tournament',
    text: [
      'Galaxy Blue closed out 2026 with a second-place finish at the MSA Holiday Tournament in Edgewood!',
      'These girls continue to battle, take steps forward and leave everything on the field. We’re proud of their effort and excited to see what they accomplish in 2027.',
      'Way to go, Galaxy Blue!'
    ],
    image: { src: 'news-msa-holiday-tournament.jpg', alt: 'Galaxy Blue players making silly faces and wearing their runner-up medals' }
  },
  {
    date: 'December 2026',
    title: 'Galaxy Blue wins the Celtic Soccer Academy Elite Cup',
    text: [
      'Blue went down 2–0 in their opening game, fought back for a tie, and didn’t allow another goal the rest of the weekend. They finished with 21 goals scored.',
      'After winning their second game on day one, the girls won their first game of day two to earn a spot in the final. There they faced a team that had beaten them before, and they rose to the challenge.',
      'Galaxy Grey had a rough first day against tough competition, came back the next day, and closed out with a hard-fought draw to build on heading into indoor season. Proud of the fight both teams showed. Way to go, Bays!'
    ],
    image: { src: 'news-celtic-elite-cup.jpg', alt: 'Galaxy Blue players and coaches wearing medals and holding a Celtic Football Club flag' }
  },
  {
    date: 'November 2026',
    title: 'Galaxy Blue wins the Columbia Fall Classic',
    text: [
      'Galaxy Blue opened Saturday with a 7–1 win over PPA, then a 4–0 shutout against Harford FC United.',
      'Sunday brought a tough 2–1 loss to Maryland United, and the girls responded like champions. With the title on the line, they stepped up, battled together, and finished the weekend lifting the trophy.',
      'What makes this group special goes far beyond the wins. It’s the growth, the chemistry, and the willingness to work for one another. Congratulations, Galaxy Blue. You’ve earned it!'
    ],
    image: { src: 'news-columbia-fall-classic.jpg', alt: 'Galaxy Blue players and coaches wearing medals with the championship trophy' }
  },
  {
    date: 'Through January 24, 2027',
    title: 'Winter at-home program is underway',
    text: 'Eight weeks of short sessions players can do at home: 30 minutes, three days a week, with a ball and a few cones.',
    link: { href: '#winter', label: 'Open the program' }
  }
];
