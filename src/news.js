// Newest first. To add a story, copy one { ... } block to the top and change the words.
// "text" can be one paragraph, or a list of paragraphs in [ ]
// "image" is optional: { src: 'photo.jpg', alt: 'What the photo shows' }, with the photo saved in the public folder
// "link" is optional: { href: '#schedule', label: 'See the schedule' }
export const news = [
  {
    date: 'December 30, 2026',
    title: 'Galaxy Blue plays the MSA Holiday Tournament',
    text: 'Galaxy Blue closes out the year with tournament games in Edgewood. Come out and cheer for the girls.',
    link: { href: '#schedule', label: 'See the schedule' }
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
