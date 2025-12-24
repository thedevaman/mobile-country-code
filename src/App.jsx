import { Button, Card, Form, Input, Select, Space } from "antd";
import React from "react";

const App = ()=>{

  const CountryField = () =>{

    return(
      <Form.Item noStyle name="countryCode">
        <Select className="!w-18" defaultValue="+91" showSearch>
          <Select.Option value="+91">India</Select.Option>
          <Select.Option value="+92">Pakistan</Select.Option>
        </Select>
      </Form.Item>
    )

  }


  const getValue = (value)=>{

    console.log(value)

  }

return(
  <div className="bg-gray-200 h-screen flex items-center justify-center">
    <Card className="!w-md">
      <Form layout="vertical" onFinish={getValue}>
        <Form.Item name='mobile' rules={[{required: true}]} label={<label className="text-lg font-medium">Mobile</label>}>
          {/* <Input 
            size="large"
            placeholder="0123456789"
            addonBefore={<CountryField />}
          /> */}

          
        <Space.Compact>
          <CountryField />
          <Input size="large" placeholder="0123456789" />
        </Space.Compact>
        </Form.Item>
        <Form.Item>
          <Button type="primary" size="large" htmlType="submit">Submit</Button>
        </Form.Item>
      </Form>
    </Card>

  </div>
)

}
export default App