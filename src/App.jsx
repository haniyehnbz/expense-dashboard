import './App.css';
import TransactionTable from './components/TransactionTable';
import transactions from './data/transactions';
function App() {
 return <TransactionTable transactions={transactions} />;
}
export default App;
