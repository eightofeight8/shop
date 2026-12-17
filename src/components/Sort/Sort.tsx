import { useState } from 'react';
import Select, { type ActionMeta, type SingleValue } from 'react-select';
import { filterStore } from '../../store/filterStore';

interface IOption {
  value: string, 
  label: string
}

const options: IOption[] = [
  { value: 'rating', label: 'По рейтингу' },
  { value: 'price', label: 'По цене' },
  { value: 'title', label: 'По названию' },
];

const Sort = () => {
  const {setSortValue} = filterStore()
  const [selected, setSelected] = useState<IOption | null>(null);
  const handleChange: (newValue: SingleValue<IOption>, actionMeta: ActionMeta<IOption>)=>void = (val)=>{
    // console.log(val);
    setSelected(val)
    if (val) {
      setSortValue(val.value)      
    }
  }
  return (
    <Select
      placeholder='Сортировать по:'
        value={selected}
        onChange={handleChange}
        options={options}
        className='sort'
      />
  )
}

export default Sort