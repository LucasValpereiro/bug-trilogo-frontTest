import { Form, Input, Select, Button } from "antd";
import { useDispatch } from "react-redux";
import { addTicket, editTicket } from "../redux/slices/ticketsSlice";
import { v4 as uuidv4 } from "uuid";
import { useEffect } from "react";
import styles from "./TicketForm.module.css"; 

export function TicketForm({ onClose, ticketToEdit }) {
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const RESPONSAVEIS = [
    "João Silva",
    "Maria Santos",
    "Pedro Oliveira",
    "Janete Lima",
    "Pedro Afonso",
    "Cláudio Michael",
    "Steve Mcdonalds",
    "Ronaldo Firmeza",
    "Judite Sousa",
    "Vanderlei Antônio",
  ];	

  const TIPOS = ["Bem", "Predial", "Procedimento"];

  useEffect(() => {
    if (ticketToEdit) {
      form.setFieldsValue({
        description: ticketToEdit.description, /* aqui estava ticketToEdit.type; como estava puxando pelo tipo, vinha a informação errada na hora de editar o ticket bug 7 */
        responsible: ticketToEdit.responsible,
        type: ticketToEdit.type,
      }); 
    } else {
      form.resetFields();
    }
  }, [ticketToEdit, form]);

  const handleSubmit = (values) => {
    if (ticketToEdit) {
      dispatch(editTicket({
        id: ticketToEdit.id, // faltando puxar ticketToEdit.id(faltando o .id), da forma que estava não puxava o id certo para editar realmente o ticket bug 4;
        description: values.description,
        responsible: values.responsible,
        type: values.type,
      }));
    } else {
      const newTicket = {
        id: uuidv4(),
        description: values.description,
        responsible: values.responsible,
        type: values.type,
        status: "Aberto",
        image: null,
        //status: 'Aberto' estava faltando, por isso não adicionava o novo ticket na coluna Abertos e nem em lugar nenhum, arrumando o bug 3 e 8;
      };
      dispatch(addTicket(newTicket));
    }

    form.resetFields();
    onClose();
  };

  return (
    <Form 
      form={form} 
      layout="vertical" 
      onFinish={handleSubmit}
      className={styles.form}
    >
      <Form.Item
        label="Descrição"
        name="description"
        rules={[
          { required: true, message: "Por favor, insira a descrição" },
          { min: 10, message: "Mínimo de 10 caracteres" },
        ]}
      >
        <Input.TextArea rows={4} placeholder="Descreva o problema..." />
      </Form.Item>

      <Form.Item
        label="Responsável"
        name="responsible"
        rules={[
          { required: true, message: "Por favor, selecione o responsável" },
        ]}
      >
        <Select placeholder="Selecione o responsável">
          {RESPONSAVEIS.map((resp) => (
            <Select.Option key={resp} value={resp}>
              {resp}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        label="Tipo"
        name="type"
        rules={[{ required: true, message: "Por favor, selecione o tipo" }]}
      >
        <Select placeholder="Selecione o tipo">
          {TIPOS.map((tipo) => (
            <Select.Option key={tipo} value={tipo}>
              {tipo}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
          {ticketToEdit ? 'Atualizar' : 'Salvar'}
        </Button>
        <Button onClick={onClose}>
          Cancelar
        </Button>
      </Form.Item>
    </Form>
  );
}