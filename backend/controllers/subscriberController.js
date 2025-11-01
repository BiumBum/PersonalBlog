import Subscriber from "../models/Subscriber.js";

export const addSubscriber = async (req, res) => {
  const subscriber = new Subscriber(req.body);
  await subscriber.save();
  res.status(201).json(subscriber);
};

export const getSubscribers = async (req, res) => {
  const subs = await Subscriber.find();
  res.json(subs);
};
