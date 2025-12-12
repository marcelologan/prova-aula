import { useState } from 'react';
import './App.css';

function App() {
 
  const[tarefas, setTarefas] = useState([
    {id:1, texto:'Estudar React', cuncluída: false},
    {id:2, texto:'Esntender Flexbox', cuncluída: false},
    {id:3, texto:'Evoluir a aplicação', cuncluída: false}
  ]);

  const[novaTarefa, setNovaTarefa] = useState('');

  const adicionarTrefa = ()=>{
    if(novaTarefa.trim()){
      setTarefas([...tarefas,{
        id:Date.now(),
        texto:novaTarefa,
        concluida:false
      }])

      setNovaTarefa('');
    };
  }

  const removerTarefa=(id)=>{
    setTarefas(tarefas.filter(tarefa=>tarefa.id!==id));
  }

  const toggleTareva = (id)=>{
    setTarefas(tarefas.map(tarefa=>
      tarefa.id === id
      ?{...tarefa, concluida:!tarefa.concluida}
      :tarefa
    ));
  }

  return (
    <div className='app'>
      <div className='container'>
        <h1>Minha Lista de Tarefas</h1>
        <div className='input-container'>
          <input 
          type='text'
          value={novaTarefa}
          onChange={(e)=>setNovaTarefa(e.target.value)}
          placeholder='Digita a nova tarerfa'
          onKeyPress={(e)=>e.key==="Enter"&&adicionarTrefa()}
          >

          </input>
          <button onClick={adicionarTrefa}>Adicionar</button>
        </div>
        <div className='lista-tarefas'>
          {tarefas.map(tarefa=>(
            <div key={tarefa.id} className='item-tarefa'>
              <span
                onClick={()=>toggleTareva(tarefa.id)}
                style={{
                  textDecoration:tarefa.concluida?'line-through':'none',
                  opacity:tarefa.cuncluída?0.0:1,
                  cursor:'pointer'
                }}
              >
                {tarefa.texto}</span>
              <button onClick={()=> removerTarefa(tarefa.id)}><b>X</b></button>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}

export default App;
