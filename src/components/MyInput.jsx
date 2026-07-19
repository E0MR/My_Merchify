import Form from "react-bootstrap/Form";

function MyInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  error,
  ...rest
}) {
  return (
    <Form.Group className="my-input mb-3" controlId={`input-${name}`}>
      {label && <Form.Label>{label}</Form.Label>}

      <Form.Control
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        isInvalid={!!error}
        {...rest}
      />

      {error && (
        <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
      )}
    </Form.Group>
  );
}

export default MyInput;
