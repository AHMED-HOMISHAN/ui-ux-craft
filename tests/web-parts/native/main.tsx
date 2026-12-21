import { useRef, useState } from 'react';
import { AppRegistry, Text, View } from 'react-native';
import { check, isFine, t, type Errors } from '../demo.js';
import { ChoiceTile } from './craft/choice-tile';
import { AccentIcon } from './craft/accent-icon';
import { DrawnIcon } from './craft/drawn-icon';
import { Field, FieldInput, Form, type FormHandle } from './craft/form';
import { MessageSheet } from './craft/message-sheet';
import { Button } from './craft/press';
import { type, useColors } from './craft/theme';

function App() {
  const colors = useColors();
  const form = useRef<FormHandle>(null);
  const [values, setValues] = useState({ name: '', time: '', terms: false });
  const [rejected, setRejected] = useState<Errors>({});
  const [asking, setAsking] = useState(false);
  const [status, setStatus] = useState('');

  const now = check(values);
  const shown = { name: rejected.name && now.name, time: rejected.time && now.time, terms: rejected.terms && now.terms };
  const change = (next: Partial<typeof values>) => setValues((old) => ({ ...old, ...next }));
  const submit = () => {
    setRejected(now);
    if (isFine(now)) setStatus(t.sent);
    else form.current?.goToFirstError();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Form ref={form} contentContainerStyle={{ padding: 16 }}>
        <Text accessibilityRole="header" style={[type.headline, { color: colors.ink }]}>{t.title}</Text>
        <View style={{ height: 700 }} />
        <Field label={t.name} required requiredWord={t.required} help={t.nameHelp} error={shown.name} answered={!now.name}>
          {(control) => <FieldInput {...control} value={values.name} onChangeText={(name) => change({ name })} />}
        </Field>
        <Field group label={t.time} required requiredWord={t.required} error={shown.time} answered={!now.time}>
          <ChoiceTile label={t.am} detail={t.amDetail} icon={<DrawnIcon name="sun" />} selected={values.time === 'am'} onPress={() => change({ time: 'am' })} />
          <ChoiceTile label={t.pm} detail={t.pmDetail} icon={<DrawnIcon name="moon" />} selected={values.time === 'pm'} onPress={() => change({ time: 'pm' })} />
        </Field>
        <Field group label={t.terms} required requiredWord={t.required} error={shown.terms} answered={!now.terms}>
          <ChoiceTile kind="checkbox" label={t.accept} selected={values.terms} onPress={() => change({ terms: !values.terms })} />
        </Field>
        <View style={{ gap: 8 }}>
          <Button label={t.send} onPress={submit} />
          <Button kind="second" label={t.open} onPress={() => setAsking(true)} />
          <Text accessibilityLiveRegion="polite" role="status" style={[type.small, { color: colors.ink2 }]}>{status}</Text>
        </View>
      </Form>
      <MessageSheet open={asking} loses title={t.ask} said={t.said} subject={t.subject} confirm={t.yes} keep={t.no} icon={<AccentIcon name="cancelled" size={64} />}
        onClose={() => setAsking(false)} onConfirm={() => { setAsking(false); setStatus(t.gone); }} />
    </View>
  );
}

const root = document.querySelector<HTMLElement>('#app')!;
root.style.cssText = 'height: 100dvh; display: flex';
document.body.style.margin = '0';
AppRegistry.registerComponent('App', () => App);
AppRegistry.runApplication('App', { rootTag: root as never, initialProps: {} }); // react-native-web takes an element here
