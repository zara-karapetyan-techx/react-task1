import "./App.css";
import ProfileCard from "./components/profile-card/ProfileCard";

function App() {
  return (
    <section>
      <ProfileCard
        name="Minas Avetisyan"
        title="Portrait of a Girl in Yellow"
        imageUrl="https://www.armenianart.center/sites/default/files/styles/watermark/public/painting-watermarked/portrait_of_a_girl_in_yellow.jpg?itok=OQ6E8Tk2"
      />
      <ProfileCard
        name="Vincent van Gogh"
        title="The Starry Night"
        imageUrl="https://sanctuarymentalhealth.org/wp-content/uploads/2021/03/The-Starry-Night-1200x630-1-979x514.jpg.webp"
      />
      <ProfileCard
        name="Ivan Aivazovsky"
        title="The Ninth Wave"
        imageUrl="https://upload.wikimedia.org/wikipedia/commons/4/4a/Hovhannes_Aivazovsky_-_The_Ninth_Wave_-_Google_Art_Project.jpg"
      />
    </section>
  );
}

export default App;
