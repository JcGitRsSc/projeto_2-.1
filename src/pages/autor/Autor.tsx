import GitHubUser from '../../components/GitHubUser/GitHubUser';
import { NavbarLancheria } from '../cardapio/Cardapio';

const Autor = () => {
  return (
    <>
      <NavbarLancheria />
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 20px', color: '#ffffff' }}>
        <GitHubUser username="qmclouca" />
      </div>
    </>
  );
};

export default Autor;