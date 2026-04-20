import LikeButton from './like-button';


    function Header(props) {
        return <h1>{ createTitle(props.title) }</h1>;
    }

    export default function HomePage() {
       const albums = [
            { id: 1, title: "Album 1" },
            { id: 2, title: "Album 2" },
            { id: 3, title: "Album 3" }
        ];


        function handleLike() {
            setLiked(liked + 1);
        }

       
        return (<div>
            <Header title="Welcome to the Home Page" />
            <p>This is the home page of our React app.</p>
            <ul>
                {albums.map(album => (
                    <li key={album.id}>{album.id}. {album.title}</li>
                ))}
            </ul>
            <LikeButton />
        </div>);
    };

    function createTitle(title) {
        if (title) {
            return title;
        } else {
            return "Default Title";
        }
    }