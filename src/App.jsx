import { Button, Card, Form, Input, Select, Space } from "antd";
import React from "react";
import { countries } from "country-codes-flags-phone-codes";

const App = ()=>{

  const CountryField = () =>{

    return(
      <Form.Item noStyle name="countryCode">
        <Select className="!w-md" showSearch 
        
        filterOption={(input,option)=>option.children.toLowerCase().includes(input.toLowerCase())}
        >
          {
            countries.map((country,index)=>(
           <Select.Option key={index} value={country.dialCode}>{country.name}</Select.Option>
            ))
          }
         
        </Select>
      </Form.Item>
    )

  }


  const getValue = (value)=>{

    value.mobile = value.countryCode+value.mobile
    delete value.countryCode
    console.log(value)

  }

return(
  <div className="bg-gray-200 h-screen flex items-center justify-center">
    <Card className="!w-xl">
      <Form layout="vertical" onFinish={getValue} initialValues={{countryCode:'+91'}}>
        <Form.Item name='mobile' rules={[{required: true}]} label={<label className="text-lg font-medium">Mobile</label>}>
          {/* <Input 
            size="large"
            placeholder="0123456789"
            addonBefore={<CountryField />}
          /> */}

          
        <Space.Compact className="w-full">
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