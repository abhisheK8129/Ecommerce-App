import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";


const CommonForm = ({
  formControls,
  formData,
  setTheFormData,
  onSubmit,
  buttonText,
  btnIsDisabled
}) => {
  function inputByComponentType(getTheInputs) {


    let element = null;
    const value = formData[getTheInputs.name] || "";


    switch (getTheInputs.componentType) {
      case("input"):
        element = (
          <Input
            name={getTheInputs.name}
            placeholder={getTheInputs.placeholder}
            id={getTheInputs.name}
            type={getTheInputs.type}
            value={value}
             onChange={(event) =>
              setTheFormData({
                ...formData,
                [getTheInputs.name]: event.target.value,
              })
            }
          />
        );
        break;

      case ("select"):
        element = (
          <Select
           onValueChange= {(value)=>{
               console.log('Selected',value)
               setTheFormData({
                   ...formData,
                   [getTheInputs.name]: value
                })
            }
        }
        value = {value}
            >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={getTheInputs.label}></SelectValue>
            </SelectTrigger>
            <SelectContent>
              {getTheInputs.options && getTheInputs.options.length > 0
                ? getTheInputs.options.map((optionItems) => (
                    <SelectItem key={optionItems.id} value={optionItems.id}>
                      {optionItems.label}
                    </SelectItem>
                  ))
                : null}
            </SelectContent>
          </Select>
        );
        break;

      case("textarea"):
        element = (
          <Textarea
            name={getTheInputs.name}
            placeholder={getTheInputs.placeholder}
            id={getTheInputs.id}
            value={value}
            onChange={(event) =>
              setTheFormData({
                ...formData,
                [getTheInputs.name]: event.target.value,
              })
            }
          ></Textarea>
        );
        break;

      default:
        element = (
          <Input
            name={getTheInputs.name}
            placeholder={getTheInputs.placeholder}
            id={getTheInputs.name}
            type={getTheInputs.type}
            value= {value}
            onChange={(event) =>
              setTheFormData({
                ...formData,
                [getTheInputs.name]: event.target.value,
              })
            }
          />
        );
        break;
    }
    return element;
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="flex flex-col gap-5">
        {formControls.map((formItems) => (
          <div className="grid w-full gap-1" key={formItems.name}>
            <Label className="mb-1">{formItems.label}</Label>
            {inputByComponentType(formItems)}
          </div>
        ))}
      </div>
      <Button disabled= {btnIsDisabled} className="mt-2 w-full" type="submit">
        {buttonText || "Submit"}
      </Button>
    </form>
  );
};

export default CommonForm;
