import './AboutPanelStyle.css'

function AboutPanel() {
/* commented to surpress errors
const entry1 = "\tWelcome to my website, there are many like it but this one is mine! I have a degree in software development, but have transitioned into working in the IT field and thought this would be a fun project to keep up my programming skills. As is likely apparent I'm no frontend developer, but I was inspired by neocities and older sites to make something a little outside of my comfort zone. Speaking of my comfort zone I typically work in languages like C#, Java, Python and Javascript. Click on the projects tab to see what I've worked on! \n\tI'm hoping to make this website a mix of personal things I've already worked on and using it as a fun way to learn new skills. If you have any thoughts and opinions please let me know, I'm not a trained webdev and would love some constructive criticism. I'm not sure what we'll be working on this site when you happen across it but thanks for visiting anyway!";
const entry1Date = "May 29, 2026";
*/
const entry2 = "\tWow it's been a while since I wrote one of these. Since my last update I've managed to fill out the homepage, projects page and photos page. Of course as soon as I get this site into a relateively presentable state one of the drives on my NAS fails and takes the whole thing offline. :/\n\t I'm currently working on getting the garage page set up, I've got big plans for it and am hoping it'll be the best page on the site. In semi-related news I just bought a second car! Its a 1997 Jaguar XJ Vanden Plas, which is not exactly something I would have expected to own, even three months ago, but it has been a blast so far and the opposite of my Miata in just about every way.\n\t Theres still a lot to do on this site, my priorities right now are the garage page, making my own guestbook (I hate Cbox but it works) and then redoing that projects page. If its something I link to potential employers I'd like it to look a bit better than it does now. As always let me know what you think of the site! Thanks for stopping by!"
const entry2Date = "Nov 23, 2026";

var currentText = entry2;
var currentDate = entry2Date;


return (
    <div className="panel panel-about" style={{ gridArea: 'about' }}>
        <div className="panel-header">
            <span>About</span>
        </div>
        <div className="about-body">
            <p> {currentText}</p>
            <p className="about-date"> {currentDate}</p>
        </div>
        <div className="about-nav"> 
            <button className='leftNav' id='leftNav'> &lt;&lt; </button>
            <p>◉ ○</p>
            <button className='rightNav' id='rightNav'> &gt;&gt; </button>
        </div>
        </div>
    )
}

export default AboutPanel