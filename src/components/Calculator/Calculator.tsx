import { ArrowLeftOutlined, DeleteOutlined } from "@ant-design/icons";
import { Button, Typography } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  clickBackspace,
  clickClear,
  clickEqual,
  clickKey
} from "./calculatorSlice.ts";
import type { RootState } from "../../app/store.ts";

import "./Calculator.css";

const {Title} = Typography;

const Calculator = () => {
  const dispatch = useDispatch();
  const {
    expression,
    result,
    isError
  } = useSelector((state: RootState) => state.calculator);
  let screenClass = 'calc-display';
  if (isError) screenClass += ' status-error';
  else if (result) screenClass += ' status-success';

  return (
    <div>
      <Title level={2} style={{marginTop: '50px'}}>Calculator Redux Toolkit</Title>
      <div className="calc-box">
        <div className={screenClass}>
          <div className="expr-text">
            {isError ? 'Error' : expression || '0'}
          </div>
          <div className="res-text">
            {result && !isError ? `= ${result}` : ''}
          </div>
        </div>

        <div className="calc-buttons-grid">
          <Button
            className="btn-c"
            onClick={() => dispatch(clickClear())}
            icon={<DeleteOutlined />}></Button>

          <Button
            className="btn-back"
            onClick={() => dispatch(clickBackspace())}
            icon={<ArrowLeftOutlined />} />

          <Button className="btn-op" onClick={() => dispatch(clickKey('/'))}>/</Button>
          <Button className="btn-op" onClick={() => dispatch(clickKey('*'))}>*</Button>

          <Button className="btn-num" onClick={() => dispatch(clickKey('7'))}>7</Button>
          <Button className="btn-num" onClick={() => dispatch(clickKey('8'))}>8</Button>
          <Button className="btn-num" onClick={() => dispatch(clickKey('9'))}>9</Button>
          <Button className="btn-op" onClick={() => dispatch(clickKey('-'))}>-</Button>

          <Button className="btn-num" onClick={() => dispatch(clickKey('4'))}>4</Button>
          <Button className="btn-num" onClick={() => dispatch(clickKey('5'))}>5</Button>
          <Button className="btn-num" onClick={() => dispatch(clickKey('6'))}>6</Button>
          <Button className="btn-op" onClick={() => dispatch(clickKey('+'))}>+</Button>

          <Button className="btn-num" onClick={() => dispatch(clickKey('1'))}>1</Button>
          <Button className="btn-num" onClick={() => dispatch(clickKey('2'))}>2</Button>
          <Button className="btn-num" onClick={() => dispatch(clickKey('3'))}>3</Button>

          <Button className="btn-eq" onClick={() => dispatch(clickEqual())}>=</Button>

          <Button className="btn-num btn-zero" onClick={() => dispatch(clickKey('0'))}>0</Button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;