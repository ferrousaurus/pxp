import type { AlertProps } from "@mantine/core";
import { Alert, Box, Button, Group, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

export type DetailedErrorAlertProps = AlertProps & {
  error: Error;
};

function DetailedErrorAlert({ error, ...props }: Readonly<DetailedErrorAlertProps>) {
  const [opened, { open, close }] = useDisclosure();

  return (
    <>
      <Alert
        color="red"
        title={
          <Group>
            <Box>{error.name}</Box>
            <Button variant="transparent" onClick={open}>
              View Details
            </Button>
          </Group>
        }
        {...props}
      >
        {error.message}
      </Alert>
      <Modal opened={opened} onClose={close} title={error.name}>
        <Box>{error.message}</Box>
      </Modal>
    </>
  );
}

export type ErrorAlertProps = AlertProps & {
  error: Error;
};

export default function ErrorAlert({ error, ...props }: Readonly<ErrorAlertProps>) {
  if (error.cause !== undefined || error.stack !== undefined) {
    return <DetailedErrorAlert error={error} {...props} />;
  }

  return (
    <Alert color="red" title={error.name} {...props}>
      {error.message}
    </Alert>
  );
}
